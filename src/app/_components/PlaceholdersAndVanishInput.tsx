// "use client"

// import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input"

// interface InputBarProps {
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
//   value: string;
// }

// export function InputBar({ onChange, onSubmit, value }: InputBarProps) {
//   const placeholders = [
//     "What's the first rule of Fight Club?",
//     "Who is Tyler Durden?",
//     "Where is Andrew Laeddis Hiding?",
//     "Write a Javascript method to reverse a string",
//     "How to assemble your own PC?",
//   ]

//   return (
//     <div className="h-[40rem] flex flex-col justify-center items-center px-4">
//       <h2 className="mb-2 sm:mb-4 text-xl text-center sm:text-5xl dark:text-white text-black">
//         Ask AllFind Anything
//       </h2>
//       <p className="mb-10 sm:mb-20 text-sm text-center dark:text-gray-300 text-gray-600">
//         It will copy paste results from various search engines(simple)
//       </p>
//       <PlaceholdersAndVanishInput
//         placeholders={placeholders}
//         onChange={onChange}
//         onSubmit={onSubmit}
//         value={value}
//       />
//     </div>
//   )
// }

"use client"

import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input"

interface InputBarProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  value: string;
}

export function InputBar({ onChange, onSubmit, value }: InputBarProps) {
  const placeholders = [
    "What's the first rule of Fight Club?",
    "Who is Tyler Durden?",
    "Where is Andrew Laeddis Hiding?",
    "Write a Javascript method to reverse a string",
    "How to assemble your own PC?",
  ]

  return (
    <div className="h-[40rem] flex flex-col justify-center items-center px-4">
      <h2 className="mb-2 sm:mb-4 text-xl text-center sm:text-5xl dark:text-white text-black">
        Ask AllFind Anything
      </h2>
      <p className="mb-10 sm:mb-20 text-sm text-center dark:text-gray-300 text-gray-600">
        It will copy paste results from various search engines(simple)
      </p>
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={onChange}
        onSubmit={onSubmit}
        value={value}
      />
    </div>
  )
}