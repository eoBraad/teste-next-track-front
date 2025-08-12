import React, { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusIcon, TrashIcon } from "lucide-react";
import { ApiClient } from "../../utils/api";
import { useTarefa } from "../../contexts/tarefaContext";

export default function FormCriarTarefa() {
  const { adicionarTarefa } = useTarefa();
  const [subtarefaList, setSubtarefaList] = useState<string[]>([""]);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo || !descricao) {
      alert("Título e descrição são obrigatórios.");
      return;
    }

    const subTarefas = subtarefaList
      .filter((subtarefa) => subtarefa.trim() !== "")
      .map((subtarefa, index) => ({
        titulo: subtarefa,
        concluida: false,
      }));

    new ApiClient()
      .createTarefa({
        titulo,
        descricao,
        subtarefas: subTarefas,
      })
      .then((response) => {
        console.log("Tarefa criada com sucesso:", response);
        adicionarTarefa(response.tarefa);
        setTitulo("");
        setDescricao("");
        setSubtarefaList([""]);
      });
  };
  return (
    <form className="flex flex-col gap-4">
      <div>
        <Label htmlFor="titulo" className="pb-2">
          Título
        </Label>
        <Input
          placeholder="Titulo"
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </div>
      <div>
        <Label htmlFor="descricao" className="pb-2">
          Descrição
        </Label>
        <Input
          placeholder="Descrição"
          id="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
      </div>
      <div>
        <p className="pb-2">Subtarefas</p>
        {subtarefaList.map((subtarefa: string, index: number) => (
          <div key={index} className="flex items-center gap-4 pb-2">
            <Input
              placeholder="Subtarefa"
              value={subtarefa}
              onChange={(e) => {
                const newList = [...subtarefaList];
                newList[index] = e.target.value;
                setSubtarefaList(newList);
              }}
            />
            <button
              type="button"
              onClick={() => {
                const newList = subtarefaList.filter(
                  (_: string, i: number) => i !== index
                );
                setSubtarefaList(newList);
              }}
              className="text-white hover:brigahtness-75 p-1 bg-red-400 cursor-pointer rounded"
            >
              <TrashIcon />
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => {
            setSubtarefaList([...subtarefaList, ""]);
          }}
          aria-label="Adicionar subtarefa"
          className="bg-gray-400 hover:brightness-75 p-2 rounded flex items-center gap-2 cursor-pointer justify-self-start"
        >
          <PlusIcon className="text-white" />
        </button>
        <button
          className="bg-green-400 px-4 py-2 font-bold rounded cursor-pointer hover:brightness-75"
          type="submit"
          onClick={handleSubmit}
        >
          Criar
        </button>
      </div>
    </form>
  );
}
