class MovieFinder extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      searchTerm: '',
      results: [],
      error: ''
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    this.setState({ searchTerm: event.target.value });
  }

  handleSubmit(event) {
    event.preventDefault();
    let { searchTerm } = this.state;
    searchTerm = searchTerm.trim();
    if (!searchTerm) return;

    const checkStatus = (response) => {
      if (response.ok) return response;
      throw new Error("Request failed");
    };
    const json = (response) => response.json();

    fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=YOUR_API_KEY`)
      .then(checkStatus)
      .then(json)
      .then(data => {
        if (data.Response === "False") {
          throw new Error(data.Error);
        }
        this.setState({ results: data.Search, error: '' });
      })
      .catch(error => {
        this.setState({ error: error.message });
      });
  }

  render() {
    const { searchTerm, results, error } = this.state;
    return (
      <div className="container">
        <form onSubmit={this.handleSubmit} className="form-inline my-4">
          <input
            type="text"
            className="form-control mr-sm-2"
            placeholder="frozen"
            value={searchTerm}
            onChange={this.handleChange}
          />
          <button className="btn btn-primary" type="submit">Search</button>
        </form>

        {(() => {
          if (error) return <p style={{color:"red"}}>{error}</p>;
          return results.map(movie =>
            <Movie key={movie.imdbID} movie={movie} />
          );
        })()}
      </div>
    );
  }
}

const Movie = (props) => {
  const { Title, Year, imdbID, Type, Poster } = props.movie;
  return (
    <div className="row mb-3">
      <div className="col-4 col-md-3">
        <a href={`https://www.imdb.com/title/${imdbID}/`} target="_blank">
          <img src={Poster} className="img-fluid"/>
        </a>
      </div>
      <div className="col-8 col-md-9">
        <a href={`https://www.imdb.com/title/${imdbID}/`} target="_blank">
          <h4>{Title}</h4>
          <p>{Type} | {Year}</p>
        </a>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<MovieFinder />);
