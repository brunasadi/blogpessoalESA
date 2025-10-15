import {Link} from "react-router-dom"

function Navbar(){
    return(
        <>
        <div className="fixed w-full flex justify-center py-4 backdrop-blur-lg bg-[#f5f5f527]
        ] text-white">
            <div className="container justify-between items-center text-lg mx-8">
               <Link to =' /home' className=" text-2xl font-bold">Blog Pessoal</Link>
                <div className="flex justify-between items-center gap-8">
                    Postagens
                    Temas
                    Cadastrar Temas
                    Perfil
                    Sair
                </div>

            </div>

        </div>
        </>
    )
}
export default Navbar;