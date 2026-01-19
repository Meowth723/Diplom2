import { Link } from 'react-router-dom';
import { Product } from '../types';
import './ProductCard.scss';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { id, title, description, thumbnail, price, stock, discountPercentage } = product;
  const discountedPrice = (price - (price * discountPercentage / 100)).toFixed(2);

  return (
    <Link to={`/product/${id}`} className="product-card">
      <div className="product-card__image-container">
        <img src={thumbnail} alt={title} className="product-card__image" />
        {discountPercentage > 0 && (
          <span className="product-card__discount">-{Math.round(discountPercentage)}%</span>
        )}
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">{title}</h3>
        <p className="product-card__description">{description}</p>
        <div className="product-card__footer">
          <div className="product-card__prices">
            <span className="product-card__price-discounted">${discountedPrice}</span>
            {discountPercentage > 0 && (
              <span className="product-card__price-original">${price}</span>
            )}
          </div>
          <div className="product-card__stock">
            <span className={`stock-badge ${stock > 10 ? 'in-stock' : stock > 0 ? 'low-stock' : 'out-of-stock'}`}>
              {stock > 10 ? `В наличии: ${stock}` : stock > 0 ? `Осталось: ${stock}` : 'Нет в наличии'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
