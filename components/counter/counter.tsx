"use client";

import { useAppSelector, useAppDispatch } from "@/app/hooks";
import { decrement, increment } from "@/components/counter/counterSlice";
import { Plus, Minus } from "lucide-react";

export default function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col items-center justify-center mt-30 gap-4">
      <h2 className="text-5xl font-bold mb-10 text-gray-100">{count}</h2>
      <div className="flex gap-10">
        <button
          className="bg-blue-500 text-gray-100 p-2 rounded-md"
          onClick={() => dispatch(increment())}
        >
          <Plus size={50} />
        </button>
        <button
          className="bg-red-500 text-gray-100 p-2 rounded-md"
          onClick={() => dispatch(decrement())}
        >
          <Minus size={50} />
        </button>
      </div>
    </div>
  );
}
