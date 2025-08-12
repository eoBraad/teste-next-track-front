import { useEffect } from "react";
import { useTarefa } from "../../contexts/tarefaContext";
import TaskForm from "../TaskForm";
import { Button } from "../ui/button";
import TaskList from "../TaskList";
import { ApiClient } from "../../utils/api";

export default function Home() {
  const { tarefas, adicionarTarefa } = useTarefa();
  useEffect(() => {
    new ApiClient().fetchTarefas().then((response) => {
      if (response) {
        response.forEach((tarefa) => {
          adicionarTarefa(tarefa);
        });
      }
    });
  }, []);
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-4 flex flex-col items-center h-screen justify-center">
      <div className="w-[90%] p-6 flex justify-between items-center bg-white dark:bg-gray-700 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold">Lista de Tarefas</h1>
        <TaskForm />
      </div>

      <div className="w-[90%] mt-6">
        {tarefas.length > 0 ? (
          <TaskList />
        ) : (
          <p className="text-gray-500">Nenhuma tarefa encontrada.</p>
        )}
      </div>
    </div>
  );
}
