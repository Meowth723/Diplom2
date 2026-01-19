import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchProductById, clearCurrentProduct } from '../store/productsSlice';
import Loader from '../components/Loader';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import './ProductPage.scss';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentProduct, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="product-page">
        <div className="error-container">
          <div className="error-icon">😞</div>
          <h2 className="error-title">Товар не найден</h2>
          <p className="error-message">{error}</p>
          <Link to="/" className="back-button">
            ← Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }

  if (!currentProduct) {
    return null;
  }

  const { title, description, thumbnail, images, price, stock, discountPercentage, brand, category, rating } = currentProduct;
  const discountedPrice = (price - (price * discountPercentage / 100)).toFixed(2);

  return (
    <div className="product-page">
      <Link to="/" className="product-page__back">
        <span className="back-arrow">←</span>
        <span>Назад в каталог</span>
      </Link>

      <div className="product-page__content">
        <div className="product-page__gallery">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={10}
            navigation
            pagination={{ clickable: true }}
            className="product-swiper-main"
          >
            {images && images.length > 0 ? (
              images.map((image, index) => (
                <SwiperSlide key={index}>
                  <div className="swiper-slide__image-container">
                    <img src={image} alt={`${title} - ${index + 1}`} />
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <div className="swiper-slide__image-container">
                  <img src={thumbnail} alt={title} />
                </div>
              </SwiperSlide>
            )}
          </Swiper>

          {images && images.length > 1 && (
            <div className="product-thumbs">
              {images.map((image, index) => (
                <div key={index} className="product-thumb">
                  <img src={image} alt={`Thumbnail ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="product-page__info">
          <div className="product-page__meta">
            {brand && <span className="product-brand">{brand}</span>}
            {category && <span className="product-category">{category}</span>}
          </div>

          <h1 className="product-page__title">{title}</h1>

          {rating && (
            <div className="product-rating">
              <span className="rating-stars">
                {'★'.repeat(Math.round(rating))}
                {'☆'.repeat(5 - Math.round(rating))}
              </span>
              <span className="rating-value">{rating.toFixed(1)}</span>
            </div>
          )}

          <p className="product-page__description">{description}</p>

          <div className="product-page__price-section">
            <div className="price-block">
              <span className="price-current">${discountedPrice}</span>
              {discountPercentage > 0 && (
                <>
                  <span className="price-original">${price}</span>
                  <span className="price-discount">-{Math.round(discountPercentage)}%</span>
                </>
              )}
            </div>
          </div>

          <div className="product-page__stock">
            <span className={`stock-indicator ${stock > 10 ? 'in-stock' : stock > 0 ? 'low-stock' : 'out-of-stock'}`}>
              {stock > 10 ? (
                <>
                  <span className="stock-icon">✓</span>
                  В наличии: {stock} шт.
                </>
              ) : stock > 0 ? (
                <>
                  <span className="stock-icon">⚠</span>
                  Осталось мало: {stock} шт.
                </>
              ) : (
                <>
                  <span className="stock-icon">✗</span>
                  Нет в наличии
                </>
              )}
            </span>
          </div>

          <div className="product-page__actions">
            <button className="btn-add-cart">
              <span className="btn-icon">🛒</span>
              Добавить в корзину
            </button>
            <button className="btn-favorite">
              <span className="btn-icon">♡</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
