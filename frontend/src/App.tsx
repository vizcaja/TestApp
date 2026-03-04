import './App.css'

    const bandNames = [
      {
        name: "Dire Straits", 
        members: "Mark Knopfler, David Knopfler, John Illsley, Pick Withers", 
        formed: 1977
      },
      {
        name: "The Smiths", 
        members: "Morrissey, Johnny Marr, Andy Rourke, Mike Joyce", 
        formed: 1982
      },
      {
        name: "The Replacements", 
        members: "Paul Westerberg, Bob Stinson, Tommy Stinson, Chris Mars", 
        formed: 1979
      },
      {
        name: "The Pixies", 
        members: "Black Francis, Joey Santiago, Kim Deal, David Lovering", 
        formed: 1986
      }
    ];


function Welcome() {
  return <h1>Criminally Underrated Bands</h1>
}

function Band({
  name, 
  members, 
  formed
}: {
  name: string, 
  members: string, 
  formed: number
}) {

  return(
    <>
      <img />
      <h2>{name}</h2>
      <h3>Original Members: {members}</h3>
      <h3>Formed: {formed}</h3>
    </>
  );
}
function BandList() {
  return(
    <>
      {
        bandNames.map((singleBand) => {
          return<Band {...singleBand} />
        })
      }
    </>
  );  
}

function App() {

  return (
    <>
      <Welcome />
      <BandList />
    </>
  )
}

export default App
