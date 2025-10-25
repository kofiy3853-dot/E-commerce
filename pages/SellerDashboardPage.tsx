import React, { useState, useMemo, useEffect } from 'react';
import { Product } from '../types';
import { MOCK_PRODUCTS, MOCK_USERS } from '../constants';
import Button from '../components/Button';
import { generateDescription } from '../services/geminiService';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';

const initialNewProductState = {
    name: '',
    keywords: '',
    description: '',
    price: '',
    category: 'Apparel - Outerwear', // Default to a specific sub-category
    condition: 'New' as Product['condition'],
    quantity: '1',
};

const categoryStructure = {
  'Apparel': ['Apparel - Outerwear', 'Apparel - Tops'],
  'Electronics': ['Electronics - Gaming', 'Electronics - Phones'],
  'Home Goods': ['Home Goods - Kitchenware'],
  'Art': ['Art - Paintings'],
  'Musical Instruments': ['Musical Instruments - Guitars'],
};

const SellerDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [allProducts, setAllProducts] = useState<Product[]>(MOCK_PRODUCTS);

  // State for the "Create New Listing" form
  const [newProductForm, setNewProductForm] = useState(initialNewProductState);
  const [isGenerating, setIsGenerating] = useState(false);

  // State for the "Edit Listing" modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  const myProducts = useMemo(() => {
    return allProducts.filter(p => p.seller.id === user?.id)
  }, [allProducts, user]);

  useEffect(() => {
    // If user logs out or changes, close any open modals
    if (!user) {
        setIsEditModalOpen(false);
    }
  }, [user]);

  const handleGenerateDescription = async () => {
    if (!newProductForm.name || !newProductForm.keywords) {
      addNotification('Please enter a product name and some keywords.', 'error');
      return;
    }
    setIsGenerating(true);
    try {
      const generatedDesc = await generateDescription(newProductForm.name, newProductForm.keywords);
      setNewProductForm(prev => ({...prev, description: generatedDesc}));
      addNotification('Description generated successfully!', 'success');
    } catch (error) {
      console.error(error);
      addNotification('Failed to generate description. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
        addNotification("You must be logged in to add a product.", 'error');
        return;
    }
    const { name, description, price, category, condition, quantity } = newProductForm;
    if (!name || !description || !price || !quantity) {
      addNotification('Please fill out all required fields.', 'error');
      return;
    }

    const newProduct: Product = {
        id: `p${Date.now()}`,
        name,
        description,
        price: parseFloat(price),
        category,
        condition,
        quantity: parseInt(quantity),
        imageUrl: `https://picsum.photos/seed/newproduct${Date.now()}/600/600`,
        seller: user,
        rating: 0,
        reviewCount: 0,
    };
    setAllProducts(prev => [...prev, newProduct]);
    addNotification(`Product "${name}" added successfully!`, 'success');
    
    // Clear form
    setNewProductForm(initialNewProductState);
  };

  const handleOpenEditModal = (product: Product) => {
    setProductToEdit(product);
    setIsEditModalOpen(true);
  };
  
  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setProductToEdit(null);
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productToEdit) return;

    setAllProducts(prev => prev.map(p => p.id === productToEdit.id ? productToEdit : p));
    addNotification('Product updated successfully!', 'success');
    handleCloseEditModal();
  };

  const handleNewProductChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewProductForm(prev => ({...prev, [name]: value}));
  };
  
  const handleEditProductChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!productToEdit) return;
    const { name, value } = e.target;
    setProductToEdit({ ...productToEdit, [name]: value });
  };


  if (!user) {
    return <div>Loading...</div>; // ProtectedRoute handles the redirect
  }
  
  const CategorySelect: React.FC<{value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, name: string, id: string}> = ({ value, onChange, name, id }) => (
    <select name={name} id={id} value={value} onChange={onChange} className="mt-1 block w-full input-style bg-white">
      {Object.entries(categoryStructure).map(([mainCat, subCats]) => (
        <optgroup key={mainCat} label={mainCat}>
          {subCats.map(subCat => (
            <option key={subCat} value={subCat}>
              {subCat.split(' - ')[1]}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-on-surface">Seller Dashboard</h1>
      
      {/* Create New Listing Section */}
      <div className="bg-surface p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Create New Listing</h2>
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label htmlFor="name" className="block text-sm font-medium text-on-surface-secondary">Product Name</label>
            <input type="text" name="name" id="name" value={newProductForm.name} onChange={handleNewProductChange} className="mt-1 block w-full input-style" required />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="keywords" className="block text-sm font-medium text-on-surface-secondary">Keywords (e.g., "durable, stylish, lightweight")</label>
            <input type="text" name="keywords" id="keywords" value={newProductForm.keywords} onChange={handleNewProductChange} className="mt-1 block w-full input-style" />
          </div>
           <div className="md:col-span-2">
            <Button type="button" onClick={handleGenerateDescription} isLoading={isGenerating} disabled={isGenerating}>
              {isGenerating ? 'Generating...' : '✨ Generate AI Description'}
            </Button>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-on-surface-secondary">Description</label>
            <textarea name="description" id="description" rows={4} value={newProductForm.description} onChange={handleNewProductChange} className="mt-1 block w-full input-style" required></textarea>
          </div>

          <div>
             <label htmlFor="price" className="block text-sm font-medium text-on-surface-secondary">Price (GH₵)</label>
             <input type="number" name="price" id="price" value={newProductForm.price} onChange={handleNewProductChange} className="mt-1 block w-full input-style" required min="0" step="0.01" />
          </div>
           <div>
             <label htmlFor="quantity" className="block text-sm font-medium text-on-surface-secondary">Quantity</label>
             <input type="number" name="quantity" id="quantity" value={newProductForm.quantity} onChange={handleNewProductChange} className="mt-1 block w-full input-style" required min="1" step="1"/>
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-on-surface-secondary">Category</label>
            <CategorySelect name="category" id="category" value={newProductForm.category} onChange={handleNewProductChange} />
          </div>
           <div>
            <label htmlFor="condition" className="block text-sm font-medium text-on-surface-secondary">Condition</label>
            <select name="condition" id="condition" value={newProductForm.condition} onChange={handleNewProductChange} className="mt-1 block w-full input-style bg-white">
                <option>New</option><option>Used - Like New</option><option>Used - Good</option><option>Used - Fair</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <Button type="submit" variant="primary">Add Product</Button>
          </div>
        </form>
      </div>

      {/* Your Listings Section */}
      <div className="bg-surface p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Your Listings ({myProducts.length})</h2>
        <div className="space-y-4">
          {myProducts.length > 0 ? myProducts.map(product => (
            <div key={product.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border rounded-md">
              <div className="flex items-center mb-2 sm:mb-0">
                <img src={product.imageUrl} alt={product.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-on-surface-secondary">GH₵{product.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Button variant="ghost" size="sm" onClick={() => handleOpenEditModal(product)}>Edit</Button>
                <Button variant="danger" size="sm" className="ml-2">Delete</Button>
              </div>
            </div>
          )) : (
            <p className="text-on-surface-secondary">You haven't listed any products yet.</p>
          )}
        </div>
      </div>

      {/* Edit Product Modal */}
      {isEditModalOpen && productToEdit && (
         <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]"
          onClick={handleCloseEditModal}
        >
          <div 
            className="bg-surface rounded-lg shadow-2xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h2 className="text-xl font-bold text-primary">Edit Listing</h2>
              <button onClick={handleCloseEditModal} className="text-on-surface-secondary hover:text-on-surface">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="md:col-span-2">
                    <label htmlFor="edit-name" className="block text-sm font-medium text-on-surface-secondary">Product Name</label>
                    <input type="text" name="name" id="edit-name" value={productToEdit.name} onChange={handleEditProductChange} className="mt-1 block w-full input-style" required />
                </div>
                 <div className="md:col-span-2">
                    <label htmlFor="edit-description" className="block text-sm font-medium text-on-surface-secondary">Description</label>
                    <textarea name="description" id="edit-description" rows={4} value={productToEdit.description} onChange={handleEditProductChange} className="mt-1 block w-full input-style" required></textarea>
                </div>
                <div>
                    <label htmlFor="edit-price" className="block text-sm font-medium text-on-surface-secondary">Price (GH₵)</label>
                    <input type="number" name="price" id="edit-price" value={productToEdit.price} onChange={handleEditProductChange} className="mt-1 block w-full input-style" required min="0" step="0.01" />
                </div>
                <div>
                    <label htmlFor="edit-quantity" className="block text-sm font-medium text-on-surface-secondary">Quantity</label>
                    <input type="number" name="quantity" id="edit-quantity" value={productToEdit.quantity} onChange={handleEditProductChange} className="mt-1 block w-full input-style" required min="1" step="1"/>
                </div>
                <div>
                    <label htmlFor="edit-category" className="block text-sm font-medium text-on-surface-secondary">Category</label>
                    <CategorySelect name="category" id="edit-category" value={productToEdit.category} onChange={handleEditProductChange} />
                </div>
                <div>
                    <label htmlFor="edit-condition" className="block text-sm font-medium text-on-surface-secondary">Condition</label>
                    <select name="condition" id="edit-condition" value={productToEdit.condition} onChange={handleEditProductChange} className="mt-1 block w-full input-style bg-white">
                        <option>New</option><option>Used - Like New</option><option>Used - Good</option><option>Used - Fair</option>
                    </select>
                </div>
                <div className="md:col-span-2 flex justify-end space-x-3">
                    <Button type="button" variant="ghost" onClick={handleCloseEditModal}>Cancel</Button>
                    <Button type="submit" variant="primary">Save Changes</Button>
                </div>
            </form>
          </div>
        </div>
      )}
      <style>{`.input-style { all: unset; display: block; width: 100%; margin-top: 0.25rem; padding: 0.5rem 0.75rem; border: 1px solid #D1D5DB; border-radius: 0.375rem; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); } .input-style:focus { outline: 2px solid transparent; outline-offset: 2px; --tw-ring-color: var(--primary); --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color); --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color); box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000); border-color: var(--primary); }`}</style>
    </div>
  );
};

export default SellerDashboardPage;