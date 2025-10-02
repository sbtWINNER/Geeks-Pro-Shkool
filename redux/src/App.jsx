import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts, addProduct } from "./store/reducers/shop/shopThunks";


const App = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.shopSlice);

  const [state, setState] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const onChange = (event) => {
    const { name, value } = event.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(addProduct(state));
    setState({ title: "", price: "", description: "", category: "", image: "" });
  };

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>📦 Товары</h1>

      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: "red" }}>❌ Ошибка: {error}</p>}

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.title}</strong> — ${product.price}
          </li>
        ))}
      </ul>

      <h2>Добавить товар</h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="title" value={state.title} onChange={onChange} placeholder="Название" /><br />
        <input type="text" name="price" value={state.price} onChange={onChange} placeholder="Цена" /><br />
        <input type="text" name="description" value={state.description} onChange={onChange} placeholder="Описание" /><br />
        <input type="text" name="category" value={state.category} onChange={onChange} placeholder="Категория" /><br />
        <input type="text" name="image" value={state.image} onChange={onChange} placeholder="URL изображения" /><br />
        <button type="submit">Добавить</button>
      </form>
    </div>
  );
};

export default App;
