import {FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon} from "@phosphor-icons/react";

function Footer(){
    const data = new Date().getFullYear();
    return(
        <>
        <div className="flex justify-center bg-indigo-900 text-white">
            <div className="container flex flex-col items-center py-4">
                <p className="txt-x1 font-bold">
                Blog Pessoal Fiap | Copyright: {data}</p>
                <p className="txt-lg">Acesse nossas redes sociais</p>
                <div className="flex gap-2">
                    <LinkedinLogoIcon size={48} weight="bold"></LinkedinLogoIcon>
                    <a href="https://www.facebook.com/seu_suariop"></a>
                    <InstagramLogoIcon size={48} weight="bold"></InstagramLogoIcon>
                    <FacebookLogoIcon size={48} weight="bold"></FacebookLogoIcon>

                </div>
            </div>

        </div>
        </>
    )
}
export default Footer;