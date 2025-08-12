import { PencilIcon, TrashIcon } from "lucide-react";
import { useTarefa } from "../../contexts/tarefaContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import TaskForm from "../TaskForm";
import { ApiClient } from "../../utils/api";

export default function TaskList() {
  const { tarefas, removerTarefa } = useTarefa();

  const handleDelete = (id: number) => {
    new ApiClient().deleteTarefa(id).then((response) => {
      console.log("Tarefa deletada com sucesso:", response);
      removerTarefa(id);
    });
  };
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Título</TableHead>
            <TableHead>Descrição</TableHead>
            <TableHead>Subtarefas</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="w-full bg-gray-50 dark:bg-gray-800">
          {tarefas.map((tarefa) => (
            <TableRow key={tarefa.id}>
              <TableCell>{tarefa.titulo}</TableCell>
              <TableCell className="max-w-[200px">{tarefa.descricao}</TableCell>
              <TableCell>{tarefa.subtarefas.length}</TableCell>
              <div className="flex items-center gap-2 py-2">
                <TaskForm tarefa={tarefa} />
                <button
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                  onClick={() => handleDelete(tarefa.id)}
                >
                  <TrashIcon className="text-red-500" />
                </button>
              </div>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
