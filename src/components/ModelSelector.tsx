import React from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronsUpDown, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface ModelSelectorProps {
  models: string[];
  selectedModel: string | null;
  onModelSelect: (model: string | null) => void;
  isLoading?: boolean;
}

export function ModelSelector({
  models,
  selectedModel,
  onModelSelect,
  isLoading = false
}: ModelSelectorProps) {
  const [open, setOpen] = React.useState(false);

  const displayText = () => {
    if (!selectedModel) {
      return "Select model...";
    }
    return selectedModel;
  };

  const formatModelName = (model: string): string => {
    // Format model name for display (e.g., "gpt-4o-mini-2024-07-18" -> "GPT-4o Mini")
    if (model.includes('gpt-4o-mini')) {
      return 'GPT-4o Mini';
    } else if (model.includes('gpt-4o')) {
      return 'GPT-4o';
    } else if (model.includes('gpt-4')) {
      return 'GPT-4';
    } else if (model.includes('gpt-3.5')) {
      return 'GPT-3.5';
    }
    // Return formatted version or original if no match
    return model
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "w-full justify-between rounded-2xl border-2 h-14 px-6 text-lg",
              "bg-card/50 backdrop-blur-sm",
              "hover:bg-card/80 transition-all duration-300",
              "focus:ring-2 focus:ring-primary/20",
              !selectedModel && "text-muted-foreground"
            )}
            disabled={isLoading}
          >
            <div className="flex items-center gap-3">
              {selectedModel ? (
                <>
                  <Cpu className="h-4 w-4" />
                  <span className="font-medium">{formatModelName(selectedModel)}</span>
                </>
              ) : (
                <>
                  <Cpu className="h-4 w-4" />
                  <span>{displayText()}</span>
                </>
              )}
            </div>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-[32rem] p-0 rounded-2xl border-2">
          <Command>
            <CommandInput 
              placeholder="Search models..." 
              className="h-12"
            />
            <CommandEmpty>No model found.</CommandEmpty>
            <CommandGroup className="max-h-64 overflow-y-auto">
              <CommandItem
                value="all"
                onSelect={() => {
                  onModelSelect(null);
                  setOpen(false);
                }}
                className="flex items-center gap-3 h-12 px-4 cursor-pointer"
              >
                <Cpu className="h-4 w-4" />
                <span className="font-medium">All Models</span>
                <Check
                  className={cn(
                    "ml-auto h-4 w-4",
                    !selectedModel ? "opacity-100" : "opacity-0"
                  )}
                />
              </CommandItem>
              {models.map((model) => {
                const isSelected = selectedModel === model;
                return (
                  <CommandItem
                    key={model}
                    value={model}
                    onSelect={() => {
                      onModelSelect(model);
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 h-12 px-4 cursor-pointer"
                  >
                    <Cpu className="h-4 w-4" />
                    <div className="flex flex-col">
                      <span className="font-medium">{formatModelName(model)}</span>
                      <span className="text-xs text-muted-foreground">{model}</span>
                    </div>
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </motion.div>
  );
}
