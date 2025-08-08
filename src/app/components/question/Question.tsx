import React from "react";

interface Props {
  title: string;
  type?: string;
  placeholder?: string;
  required?: true;
  min?: number;
  max?: number;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Question({
  title,
  type = "text",
  placeholder,
  required,
  min,
  max,
  name,
  value,
  onChange,
}: Props) {
  return (
    <div className="w-full">
      <label className="w-full flex flex-col gap-5">
        <h3 className="text-white font-black">{title}:</h3>
        <input
          type={type}
          placeholder={placeholder}
          required={!!required}
          min={min}
          max={max}
          name={name}
          value={value}
          onChange={onChange}
          className="block w-[95%] ml-auto bg-white h-10 rounded-sm px-2"
        />
      </label>
      <div className="my-5 h-[1px] border border-white" />
    </div>
  );
}
