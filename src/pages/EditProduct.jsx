import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    qtyUnit: '',
    pricePerUnit: '',
    retailPrice: '',
    wholesalePrice: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setFetching(true);
      const response = await api.get(`/products/${id}`);
      if (response.data.success) {
        const product = response.data.data;
        setFormData({
          name: product.name,
          qtyUnit: product.qtyUnit.toString(),
          pricePerUnit: product.pricePerUnit.toString(),
          retailPrice: product.retailPrice != null ? product.retailPrice.toString() : '',
          wholesalePrice: product.wholesalePrice != null ? product.wholesalePrice.toString() : ''
        });
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch product');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.name.trim()) {
      setError('Product name is required');
      setLoading(false);
      return;
    }

    if (!formData.qtyUnit || parseFloat(formData.qtyUnit) <= 0) {
      setError('Quantity unit must be greater than 0');
      setLoading(false);
      return;
    }

    if (!formData.pricePerUnit || parseFloat(formData.pricePerUnit) <= 0) {
      setError('Price per unit must be greater than 0');
      setLoading(false);
      return;
    }

    try {
      const response = await api.put(`/products/${id}`, {
        name: formData.name.trim(),
        qtyUnit: parseInt(formData.qtyUnit),
        pricePerUnit: parseFloat(formData.pricePerUnit),
        retailPrice: formData.retailPrice ? parseFloat(formData.retailPrice) : undefined,
        wholesalePrice: formData.wholesalePrice ? parseFloat(formData.wholesalePrice) : undefined
      });

      if (response.data.success) {
        navigate('/dashboard/products');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update product');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
        <p className="mt-1 text-sm text-gray-600">Update product information</p>
      </div>

      <div className="rounded-lg bg-white shadow p-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-md bg-red-50 p-4 text-sm text-red-800">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
              placeholder="Enter product name"
            />
          </div>

          <div>
            <label htmlFor="qtyUnit" className="block text-sm font-medium text-gray-700">
              Quantity Unit <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="qtyUnit"
              name="qtyUnit"
              required
              min="1"
              value={formData.qtyUnit}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
              placeholder="Enter quantity unit"
            />
            <p className="mt-1 text-xs text-gray-500">The quantity unit for this product (e.g., 1, 5, 10)</p>
          </div>

          <div>
            <label htmlFor="pricePerUnit" className="block text-sm font-medium text-gray-700">
              Price Per Unit (₹) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="pricePerUnit"
              name="pricePerUnit"
              required
              min="0"
              step="0.01"
              value={formData.pricePerUnit}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
              placeholder="Enter price per unit"
            />
            <p className="mt-1 text-xs text-gray-500">Price per unit in Indian Rupees</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="retailPrice" className="block text-sm font-medium text-gray-700">
                Retail Price (₹) <span className="text-gray-400">(optional)</span>
              </label>
              <input
                type="number"
                id="retailPrice"
                name="retailPrice"
                min="0"
                step="0.01"
                value={formData.retailPrice}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                placeholder="Enter retail price"
              />
            </div>
            <div>
              <label htmlFor="wholesalePrice" className="block text-sm font-medium text-gray-700">
                Wholesale Price (₹) <span className="text-gray-400">(optional)</span>
              </label>
              <input
                type="number"
                id="wholesalePrice"
                name="wholesalePrice"
                min="0"
                step="0.01"
                value={formData.wholesalePrice}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                placeholder="Enter wholesale price"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard/products')}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Updating...' : 'Update Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}



