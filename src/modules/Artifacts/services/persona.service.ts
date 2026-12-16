import { PersonaDto } from "../types/dto/persona";
import { PersonaCreateDto } from "../types/dto/persona-create";
import { PersonaUpdateDto } from "../types/dto/persona-update";
import api from "@/api/client";

import { crudService } from "./crud-service";
import { Paths } from "./paths";

export const PersonaService = {
  ...crudService<PersonaDto, PersonaCreateDto, PersonaUpdateDto>(Paths.PERSONA),

  /**
   * PDF server-side: o backend gera um PDF de texto real (selecionável,
   * acessível a leitores de tela) no idioma do Accept-Language.
   */
  exportPdf: async (id: string, language: string): Promise<Blob> => {
    const result = await api.get(`${Paths.PERSONA}/${id}/pdf`, {
      responseType: "blob",
      headers: { "Accept-Language": language },
    });
    const blob = result.data as Blob;
    // Se o backend não tiver o endpoint (404/403 JSON), não salvar um
    // arquivo ilegível no lugar do PDF — falha e mostra o toast de erro
    if (!blob.type.includes("application/pdf")) {
      throw new Error("Resposta não é um PDF");
    }
    return blob;
  },
};
