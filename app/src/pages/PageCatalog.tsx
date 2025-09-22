import {Catalog} from "@/features/Catalog";


export const PageCatalog = () => {
    return <main className="container">
        <div className="row">
            <div className="col">
                <Catalog showSearch={true}/>
            </div>
        </div>
    </main>
}