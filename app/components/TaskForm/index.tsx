import {
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import type { Tarefa } from "../../types/tarefa";
import { Dialog, DialogHeader } from "../ui/dialog";
import { Button } from "../ui/button";
import FormCriarTarefa from "../formCriarTarefa";
import { PencilIcon } from "lucide-react";
import type { SubTarefa } from "../../types/tarefa";
import { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { ApiClient } from "../../utils/api";
import { useTarefa } from "../../contexts/tarefaContext";

type TaskFormProps = {
  tarefa?: Tarefa;
};

export default function TaskForm({ tarefa }: TaskFormProps) {
  const { atualizarTarefa } = useTarefa();
  const [subTarefas, setSubtarefa] = useState<SubTarefa[]>(
    tarefa?.subtarefas || []
  );

  const [titulo, setTitulo] = useState<string>(tarefa?.titulo || "");
  const [descricao, setDescricao] = useState<string>(tarefa?.descricao || "");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo || !descricao) {
      alert("Título e descrição são obrigatórios.");
      return;
    }

    const updatedTarefa = {
      titulo: tarefa!.titulo,
      descricao: tarefa!.descricao,
      subtarefas: subTarefas.map((subtarefa) => ({
        id: subtarefa.id,
        titulo: subtarefa.titulo,
        concluida: subtarefa.concluida,
      })),
    };

    new ApiClient().updateTarefa(tarefa!.id, updatedTarefa).then((response) => {
      atualizarTarefa(response.tarefa);
    });
  };
  return tarefa ? (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="cursor-pointer hover:brightness-85">
            <PencilIcon className="text-blue-500" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-gray-900">
          <DialogHeader>
            <DialogTitle>Editando Tarefa</DialogTitle>
          </DialogHeader>
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="titulo" className="pb-2">
                Título
              </Label>
              <Input
                id="titulo"
                placeholder="titulo"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="descricao" className="pb-2">
                Descrição
              </Label>
              <Input
                id="descricao"
                placeholder="Descrição"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>
            <div>
              <h2>Subtarefas</h2>
              <div>
                {subTarefas.map((subtarefa, index) => (
                  <div key={index} className="flex items-center gap-4 pb-2">
                    <Input
                      placeholder="Subtarefa"
                      value={subtarefa.titulo}
                      onChange={(e) => {
                        const newList = [...subTarefas];
                        newList[index].titulo = e.target.value;
                        setSubtarefa(newList);
                      }}
                    />
                    <Checkbox
                      onCheckedChange={(e) => {
                        const newList = [...subTarefas];
                        newList[index].concluida = e as boolean;
                        setSubtarefa(newList);
                      }}
                      checked={subtarefa.concluida}
                    />
                  </div>
                ))}
              </div>
            </div>
            <Button
              className="px-4 py-2 bg-green-400 cursor-pointer hover:brightness-75"
              onClick={handleSubmit}
            >
              Salvar
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  ) : (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="bg-gray-600 cursor-pointer hover:brightness-85">
            Criar Tarefa
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-gray-900">
          <DialogHeader>
            <DialogTitle>Crie uma tarefa</DialogTitle>
          </DialogHeader>
          <FormCriarTarefa />
        </DialogContent>
      </Dialog>
    </div>
  );
}
