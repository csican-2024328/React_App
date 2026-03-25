import React from 'react';

import { useState } from 'react';

export const Contador = () => {

    const [contador, setContador] = useState(0);

    return (
        <div>
        <div>Contador: {contador}</div>

        <button onClick={ () => setContador(contador + 1)}>
            Incrementar
        </button>

        <button onClick={ () => setContador(contador - 1)}>
            Disminuir
        </button>
        </div>
    )
}