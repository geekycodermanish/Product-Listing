import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { formatCurrency, getImageUrl, truncateText } from '../../utils/helpers.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400 text-yellow-400 opacity-50" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Link to={`/products/${product._id}`}>
      <Card className="group hover:shadow-lg transition-shadow duration-200 h-full">
        {/* Product Image */}
        <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-100">
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            onError={(e) => {
              e.target.src = '/placeholder-image.jpg';
            }}
          />
        </div>

        <Card.Content className="p-4">
          {/* Product Title */}
          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {truncateText(product.title, 60)}
          </h3>

          {/* Product Description */}
          <p className="text-sm text-gray-600 mb-3">
            {truncateText(product.description, 80)}
          </p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {renderStars(product.rating || 0)}
            </div>
            <span className="ml-2 text-sm text-gray-600">
              ({product.rating || 0})
            </span>
          </div>

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">
                {formatCurrency(product.price)}
              </span>
            </div>

            <Button
              size="sm"
              onClick={handleAddToCart}
              className="flex items-center space-x-1"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add</span>
            </Button>
          </div>
        </Card.Content>
      </Card>
    </Link>
  );
};

export default ProductCard;