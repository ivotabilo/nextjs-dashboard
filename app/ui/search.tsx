'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams(); // ->Te permite leer los parámetros que están en la URL actual. 
  const pathname = usePathname(); // --> Te devuelve la ruta de la URL en la que estás parado, sin los parámetros.
  const { replace } = useRouter(); // --> Te da acceso a funciones para navegar (ir a otra página, volver atrás, refrescar). use su funcion replace para remplazar mi URL en la barra de direcciones
  
  const handleSearch = useDebouncedCallback((term) => {
    
    console.log(`Searching... ${term}`);
    const params = new URLSearchParams(searchParams);
    params.set('page', '1'); // 👈 resetea la página a 1
    if (term) {
      params.set('query', term);
    } 
    else {
      params.delete('query'); // si el input esta vacio borra esa etiqueta query de la url
    }
    replace(`${pathname}?${params.toString()}`); // --> pathname es la URL EN LA Q ESTAMOS LE AGREGA LO Q ENTRA POR EL INPUT ?query="input"
  }, 300);
  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        onChange={(e) => {      //--> capta evento en front escribir en un input
          handleSearch(e.target.value);
        }}
        defaultValue={searchParams.get('query')?.toString()} //-> sincronizar input con URL
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
