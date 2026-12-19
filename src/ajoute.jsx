import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouNote } from "./actions";

export default function Ajouter(){

    const dispatch = useDispatch();
    const navigate=useNavigate();
    const notes = useSelector(state=>state);

    const [titre,settitre]=useState("")
    const [contenu,setcontenu]=useState("")

    function noteAjouter(e){
       e.preventDefault();
        const nouveauId = notes.length > 0
    ? Math.max(...notes.map(n => n.id)) + 1
    : 1;

        const nouvelleNote ={
            id:nouveauId,
            titre:titre,
            contenu:contenu,
            important:false,
        }
        dispatch(ajouNote(nouvelleNote))
        navigate('/')
    }

    return(
        <>
        <h2 className="mb-3">Ajouter une note</h2>
        <form onSubmit={noteAjouter} className="card card-body">
            <div className="mb-3">
                <label className="form-label">Titre</label>
                <input type="text" className="form-control" value={titre} onChange={(e)=>settitre(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Contenu</label>
                <textarea className="form-control" rows="4" value={contenu} onChange={(e)=>setcontenu(e.target.value)}></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Ajouter la note</button>
        </form>
        </>
    );
}
