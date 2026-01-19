import './Loader.scss';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader">
        <div className="loader__ring"></div>
        <div className="loader__ring"></div>
        <div className="loader__ring"></div>
        <span className="loader__text">Загрузка...</span>
      </div>
    </div>
  );
};

export default Loader;
