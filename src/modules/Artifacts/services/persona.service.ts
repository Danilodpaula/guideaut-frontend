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
    return result.data as Blob;
  },
};
