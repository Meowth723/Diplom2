import { useEffect, ChangeEvent } from 'react';
import ReactPaginate from 'react-paginate';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchProducts, setSortBy, setOrder, clearError } from '../store/productsSlice';
import './HomePage.scss';

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { items, total, skip, limit, loading, error, sortBy, order } = useAppSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts({ limit, skip, sortBy, order }));
  }, [dispatch, limit, skip, sortBy, order]);

  const handlePageChange = (event: { selected: number }) => {
    const newSkip = event.selected * limit;
    dispatch(fetchProducts({ limit, skip: newSkip, sortBy, order }));
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === '') {
      dispatch(setSortBy(''));
      dispatch(setOrder('asc'));
      dispatch(fetchProducts({ limit, skip: 0, sortBy: '', order: 'asc' }));
    } else {
      const [field, sortOrder] = value.split('-');
      dispatch(setSortBy(field));
      dispatch(setOrder(sortOrder as 'asc' | 'desc'));
      dispatch(fetchProducts({ limit, skip: 0, sortBy: field, order: sortOrder as 'asc' | 'desc' }));
    }
  };

  const pageCount = Math.ceil(total / limit);
  const currentPage = Math.floor(skip / limit);

  if (error) {
    return (
      <div className="home-page">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Ошибка загрузки</h2>
          <p className="error-message">{error}</p>
          <button 
            className="error-button"
            onClick={() => {
              dispatch(clearError());
              dispatch(fetchProducts({ limit, skip: 0, sortBy, order }));
            }}
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-page__header">
        <div className="home-page__title-section">
          <h1 className="home-page__title">Каталог товаров</h1>
          <p className="home-page__subtitle">
            Найдено {total} товаров • Страница {currentPage + 1} из {pageCount}
          </p>
        </div>
        
        <div className="home-page__controls">
          <div className="sort-control">
            <label htmlFor="sort" className="sort-control__label">
              Сортировка:
            </label>
            <select
              id="sort"
              className="sort-control__select"
              value={sortBy ? `${sortBy}-${order}` : ''}
              onChange={handleSortChange}
            >
              <option value="">По умолчанию</option>
              <option value="title-asc">По названию (А-Я)</option>
              <option value="title-desc">По названию (Я-А)</option>
              <option value="price-asc">По цене (возрастание)</option>
              <option value="price-desc">По цене (убывание)</option>
              <option value="stock-asc">По количеству (возрастание)</option>
              <option value="stock-desc">По количеству (убывание)</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="products-grid">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {pageCount > 1 && (
            <div className="pagination-container">
              <ReactPaginate
                previousLabel="← Назад"
                nextLabel="Вперёд →"
                breakLabel="..."
                pageCount={pageCount}
                marginPagesDisplayed={1}
                pageRangeDisplayed={3}
                onPageChange={handlePageChange}
                containerClassName="pagination"
                activeClassName="active"
                previousClassName="pagination__prev"
                nextClassName="pagination__next"
                pageClassName="pagination__page"
                breakClassName="pagination__break"
                disabledClassName="disabled"
                forcePage={currentPage}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
