export function LoadState({ loading, error, empty = false }){
    if(loading){
        return(
            <div className="state-message">
                <span className="spinner"/>
                Cargando el universo
            </div>
        );
    }

    if(error){
        return(
            <div className="state-message error-message">
                {error}
                <small>Comprueba tu conexión e inténtalo de nuevo.</small>
            </div>
        );
    }

    if(empty){
        return <div className="state-message">Todavía no hay elementos para mostrar.</div>
    }
}