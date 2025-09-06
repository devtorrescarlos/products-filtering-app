import { Search, CheckIcon, ChevronDownIcon } from "lucide-react";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";

export default function FilterAside({
  category,
  searchQuery,
  price,
  handleSelect,
  handleQuery,
  handlePrice,
  resetFilters
}) {
  const categories = [
    "todos",
    "men's clothing",
    "women's clothing",
    "jewelery",
    "electronics",
  ];

  return (
    <aside className="bg-gray-100 border-1 border-gray-200 lg:w-64 rounded-lg mt-10 p-4 max-h-fit">
      <p className="mb-5 font-bold text-gray-900">Filtros</p>
      <div className="flex flex-col space-y-6">
        <div className="border-b-1 border-gray-300 p-2">
          <label className="text-sm font-medium mb-2 block">Buscar</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              onChange={(e) => handleQuery(e)}
              value={searchQuery}
              type="text"
              className="pl-10 text-sm outline-none border-1 border-gray-300 px-2 py-1 rounded-lg"
              placeholder="Buscar Productos..."
            />
          </div>
        </div>

        <div className="border-b-1 border-gray-300 p-2">
          <label className="text-sm font-medium mb-2 block">Categorías</label>
          <Select.Root value={category} onValueChange={handleSelect}>
            <Select.Trigger className="inline-flex items-center justify-between w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <Select.Value placeholder="Seleccionar categoría" />
              <Select.Icon className="text-gray-400">
                <ChevronDownIcon />
              </Select.Icon>
            </Select.Trigger>

            <Select.Portal>
              <Select.Content className="overflow-hidden bg-gray-100 rounded-md shadow-lg border border-gray-200">
                <Select.ScrollUpButton />
                <Select.Viewport className="p-1">
                  {categories.map((categoryItem) => (
                    <Select.Item
                      key={categoryItem}
                      value={categoryItem}
                      className="relative flex items-center px-8 py-2 text-sm text-gray-700 rounded-md cursor-pointer select-none hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:bg-gray-100 focus:text-gray-900"
                    >
                      <Select.ItemText>{categoryItem}</Select.ItemText>
                      <Select.ItemIndicator className="absolute left-2 inline-flex items-center">
                        <CheckIcon />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.Viewport>
                <Select.ScrollDownButton />
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        </div>

        <div className="border-b-1 border-gray-300 p-2  ">
          <label className="text-sm font-medium mb-2 block">Precio</label>
          <div className="flex justify-between items-center text-gray-600">
            <p>$5</p>
            <p>$1000</p>
          </div>

          <Slider.Root
            className="relative flex h-5 w-full touch-none select-none items-center"
            defaultValue={[5]}
            value={[price]}
            max={1000}
            step={15}
            onValueChange={handlePrice}
          >
            <Slider.Track className="relative h-[3px] grow rounded-full bg-gray-200">
              <Slider.Range className="absolute h-full rounded-full bg-blue-500" />
            </Slider.Track>
            <Slider.Thumb
              className="block size-4 rounded-[10px] shadow-[0_2px_10px]  hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-150 bg-white outline-none shadow-4xl shadow-blue-500"
              aria-label="Volume"
            />
          </Slider.Root>
          <button
            onClick={resetFilters}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </aside>
  );
}
