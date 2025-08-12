export interface SubTarefa {
  id: number;
  titulo: string;
  concluida: boolean;
  dataCriacao: Date;
  tarefa_Id: number;
}

export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  dataCriacao: Date;
  subtarefas: SubTarefa[];
}
