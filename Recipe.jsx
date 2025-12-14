export default function RecipeCard(props){
    return  (
        <div className="recipe-container">
            <header className="recipe-header">
                <h2>{props.Recipename}</h2>
                <p>{props.Time}</p>
            </header>
            
            <section className="recipe-details">
                <div>
                <p>{props.serving}</p>
                <p>{props.difficulty}</p>
                <p>{props.type}</p>
                </div>
                <img className ="fooding"
                src={props.img} alt="chai image" />
            </section>


            <footer className="recipe-footer">
                <small>{props.chefname}</small>
            </footer>
        </div>
    );
}