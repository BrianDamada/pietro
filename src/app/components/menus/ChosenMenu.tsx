"use client";
import React from "react";
import { chosen_menu } from "../../forms/formList";

interface Props {
  selectedMenu: keyof typeof chosen_menu;
  setSelectedMenu: (menu: keyof typeof chosen_menu) => void;
  selectedItems: Record<string, string[]>;
  setSelectedItems: React.Dispatch<
    React.SetStateAction<Record<string, string[]>>
  >;
}

export default function ChosenMenu({
  selectedMenu,
  setSelectedMenu,
  selectedItems,
  setSelectedItems,
}: Props) {
  const handleMenuChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedMenu(e.target.value as keyof typeof chosen_menu);
  };

  const handleCheckboxChange = (
    categoryName: string,
    item: string,
    max: number
  ) => {
    const currentSelected = selectedItems[categoryName] || [];

    if (currentSelected.includes(item)) {
      const newSelected = currentSelected.filter((i) => i !== item);
      setSelectedItems({ ...selectedItems, [categoryName]: newSelected });
    } else {
      if (currentSelected.length < max) {
        const newSelected = [...currentSelected, item];
        setSelectedItems({ ...selectedItems, [categoryName]: newSelected });
      } else {
        const newSelected = [...currentSelected.slice(0, -1), item];
        setSelectedItems({ ...selectedItems, [categoryName]: newSelected });
      }
    }
  };

  return (
    <div>
      <h2 className="text-white text-[24px] font-black my-4">
        Escolha o Cardápio
      </h2>
      <div className="md:grid-cols-3 grid-cols-2 grid-flow-row grid">
        {Object.keys(chosen_menu).map((menuName) => (
          <label
            key={menuName}
            className="flex items-center cursor-pointer m-2 p-2 text-white"
          >
            <input
              type="radio"
              name="menu"
              value={menuName}
              checked={selectedMenu === menuName}
              onChange={handleMenuChange}
              className="m-3"
            />
            <p>{menuName}</p>
          </label>
        ))}
      </div>

      <div>
        {Object.entries(chosen_menu[selectedMenu]).map(
          ([categoryName, category]) => (
            <div key={categoryName}>
              <h2 className="text-white text-[24px] font-black my-4">
                {categoryName}:
              </h2>
              <div className="md:grid-cols-3 grid-cols-2 grid-flow-row grid">
                {category.items.map((item) => (
                  <label
                    className={`flex items-center cursor-pointer m-2 p-2 text-white transition duration-300 ease-in-out
                    hover:text-amber-300 hover:scale-105
                    ${
                      selectedItems[categoryName]?.includes(item)
                        ? "text-amber-300 scale-105"
                        : ""
                    }
                `}
                    key={item}
                  >
                    <input
                      type="checkbox"
                      className="m-3"
                      checked={
                        selectedItems[categoryName]?.includes(item) || false
                      }
                      onChange={() =>
                        handleCheckboxChange(categoryName, item, category.max)
                      }
                    />
                    <p
                      className={
                        selectedItems[categoryName]?.includes(item)
                          ? "text-amber-300 font-black"
                          : ""
                      }
                    >
                      {item}
                    </p>
                  </label>
                ))}
              </div>
              <hr />
            </div>
          )
        )}
      </div>
    </div>
  );
}
