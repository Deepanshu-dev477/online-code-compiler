"use client";

import * as Select from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";
import { LANGUAGES, type Language } from "@/lib/languages";

interface LanguageSelectorProps {
  selected: Language;
  onSelect: (lang: Language) => void;
}

export default function LanguageSelector({ selected, onSelect }: LanguageSelectorProps) {
  return (
    <Select.Root
      value={selected.id}
      onValueChange={(id) => {
        const lang = LANGUAGES.find((l) => l.id === id);
        if (lang) onSelect(lang);
      }}
    >
      <Select.Trigger
        className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium
          bg-[#313244] text-[#cdd6f4] border border-[#45475a]
          hover:bg-[#45475a] hover:border-[#585b70]
          focus:outline-none focus:ring-2 focus:ring-[#89b4fa]/50
          transition-colors cursor-pointer min-w-[140px] justify-between"
        aria-label="Select language"
      >
        <Select.Value />
        <Select.Icon>
          <ChevronDown className="w-4 h-4 text-[#6c7086]" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          className="z-50 overflow-hidden rounded-lg border border-[#45475a]
            bg-[#1e1e2e] shadow-2xl shadow-black/40
            data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95
            data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
          position="popper"
          sideOffset={6}
        >
          <Select.Viewport className="p-1">
            {LANGUAGES.map((lang) => (
              <Select.Item
                key={lang.id}
                value={lang.id}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm
                  text-[#cdd6f4] cursor-pointer select-none
                  data-[highlighted]:bg-[#313244] data-[highlighted]:outline-none
                  data-[state=checked]:text-[#89b4fa]"
              >
                <Select.ItemText>{lang.label}</Select.ItemText>
                <Select.ItemIndicator className="ml-auto">
                  <Check className="w-3.5 h-3.5" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
