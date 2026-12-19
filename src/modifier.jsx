import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate ,useParams} from "react-router-dom";
import { modifierNote } from "./actions";

export default function Modifier(){
    const {id}=useParams();
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const notes = useSelector(state=>state);
    const note = notes.find((n)=>n.id===Number(id))

    const [titre,settitre]=useState(note?.titre ?? "")
    const [contenu,setcontenu]=useState(note?.contenu ?? "")

    function noteModifier(e){
        e.preventDefault();
        dispatch(modifierNote({
            id:Number(id),
            titre,
            contenu,
        }))
        navigate('/')
    }

    if (!note) {
        return <p>Note introuvable</p>;
    };

    return(
        <>
        <h2 className="mb-3">Modifier la note</h2>
        <form onSubmit={noteModifier} className="card card-body">
            <div className="mb-3">
                <label className="form-label">Titre</label>
                <input type="text" className="form-control" value={titre} onChange={(e)=>settitre(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Contenu</label>
                <textarea className="form-control" rows="4" value={contenu} onChange={(e)=>setcontenu(e.target.value)}></textarea>
            </div>
            <button type="submit" className="btn btn-primary">modifier la note</button>
        </form>
        </>
    );
}
