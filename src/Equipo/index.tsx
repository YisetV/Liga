import { useParams } from "react-router";
import { useEffect, useState } from "react";

interface TeamData {
  team: {
    name: string;
    info: {
      city: string;
      founded: string;
      stadium: string;
      president: string;
      last_title: string;
    };
    ranking: {
      position: string;
      competition: string;
    };
    social: {
      facebook: string;
      instagram: string;
      x: string;
    };
    links: {
      store: string;
      tickets: string;
    };
  };
}

function Equipo (){
    const {equipo} = useParams<{ equipo: string }>()

     const [ranking, setRanking] = useState<TeamData|null>(null);

    useEffect(() => {
        const fetchData = async () => {
          try {
            const res = await fetch('https://raw.githubusercontent.com/sdtibata/dataliga/main/${equipo}.json')
            const data = await res.json()
    
            setRanking(data.standings[0].ranking)
            } catch (error) {
            console.error('Error cargando datos:', error)
          }
        }
    
        fetchData()
      }, [])

      if(!ranking) return <p>Cargando.....</p>;
    return (
    <>
       <p>{equipo}</p>
       <p>{ranking.team.name}</p>
    </>
    )  
}

export default Equipo