"use client";
import React, { useState } from "react";
import Question from "./components/question/Question";
import { QuestionsList, chosen_menu } from "./forms/formList";
import ChosenMenu from "./components/menus/ChosenMenu";

export default function Home() {
  const [formData, setFormData] = useState<Record<string, string>>(
    Object.fromEntries(QuestionsList.map((q) => [q.name || "", ""]))
  );

  const [selectedMenu, setSelectedMenu] =
    useState<keyof typeof chosen_menu>("Pé de Suspiro");
  const [selectedItems, setSelectedItems] = useState<Record<string, string[]>>(
    {}
  );

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSendWhatsApp = () => {
    const numero = "5514996589736";
    let mensagem = "Pedido Buffet:%0A%0A";

    Object.entries(formData).forEach(([campo, valor]) => {
      mensagem += `${campo}: ${valor}%0A`;
    });

    mensagem += `%0ACardápio escolhido: ${selectedMenu}%0A`;

    Object.entries(selectedItems).forEach(([categoria, itens]) => {
      mensagem += `${categoria}: ${itens.join(", ")}%0A`;
    });

    const link = `https://wa.me/${numero}?text=${mensagem}`;
    window.open(link, "_blank");
  };

  return (
    <div className="w-[100vw] flex flex-col items-center bg-pink-300">
      <div className="w-full max-w-[920px] flex flex-col items-center min-h-[100vh]">
        <header className="bg-[#b768b9ff] w-full flex justify-center items-center rounded-xl shadow-pink-950/35 shadow-md">
          <img
            src="/Logo Buffet.png"
            alt="PÉ DE ALGODÃO"
            className="w-[372px] mb-5"
          />
        </header>
        <main className="w-full bg-[#b768b9ff] px-[5vw] pb-10 rounded-xl shadow-pink-950/35 shadow-md">
          <form onSubmit={(e) => e.preventDefault()}>
            <div>
              {QuestionsList.map((quest, index) => (
                <Question
                  key={index}
                  title={quest.title}
                  type={quest.type}
                  min={quest.min}
                  max={quest.max}
                  name={quest.name || ""}
                  value={formData[quest.name || ""] || ""}
                  onChange={handleFormChange}
                />
              ))}
            </div>
          </form>
        </main>
        <div className="bg-pink-400 w-full px-[10vw] py-10 rounded-xl shadow-pink-950/35 shadow-md">
          <ChosenMenu
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
            selectedItems={selectedItems}
            setSelectedItems={setSelectedItems}
          />
        </div>
        <footer className="w-full h-36 flex items-center justify-center">
          <button
            onClick={handleSendWhatsApp}
            className="bg-green-600 cursor-pointer text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700"
          >
            Enviar pelo WhatsApp
          </button>
        </footer>
      </div>
    </div>
  );
}
