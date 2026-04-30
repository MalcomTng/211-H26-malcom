function Error({ errorMessage }) {
  return (
    <div className="status-view">
        <div className="error-message" />
      <h2>Une erreur est survenue lors du chargement du livre :</h2>
      <h3>{errorMessage}</h3>
    </div>
  )
}

export default Error;