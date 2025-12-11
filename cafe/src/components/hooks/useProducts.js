import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
} from "../../api/productsApi";

export const QUERY_KEYS = {
  PRODUCTS: "products",
  PRODUCT: "product",
  SEARCH_PRODUCTS: "searchProducts",
};

export const useProducts = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5,
    select: (data) => data,
  });
};

export const useProduct = (id) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT, id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });
};

export const useSearchProducts = (searchTerm) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SEARCH_PRODUCTS, searchTerm],
    queryFn: () => searchProducts(searchTerm),
    enabled: searchTerm.length > 0,
    staleTime: 1000 * 30,
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });

      const previousProducts = queryClient.getQueryData([QUERY_KEYS.PRODUCTS]);

      queryClient.setQueryData([QUERY_KEYS.PRODUCTS], (old) => [
        ...old,
        { ...newProduct, id: Date.now() },
      ]);

      return { previousProducts };
    },
    onError: (error, newProduct, context) => {
      queryClient.setQueryData([QUERY_KEYS.PRODUCTS], context.previousProducts);
      console.error("Error creating product:", error);
    },
    onSuccess: (data) => {
      console.log("Product created successfully:", data);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,
    onMutate: async (updatedProduct) => {
      await queryClient.cancelQueries({
        queryKey: [QUERY_KEYS.PRODUCTS],
      });

      const previousProducts = queryClient.getQueryData([QUERY_KEYS.PRODUCTS]);

      queryClient.setQueryData([QUERY_KEYS.PRODUCTS], (old) =>
        old.map((product) =>
          product.id === updatedProduct.id
            ? { ...product, ...updatedProduct }
            : product
        )
      );

      return { previousProducts };
    },
    onError: (error, updatedProduct, context) => {
      queryClient.setQueryData([QUERY_KEYS.PRODUCTS], context.previousProducts);
      console.error("Error updating product:", error);
    },
    onSuccess: (data) => {
      console.log("Product updated successfully:", data);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });

      const previousProducts = queryClient.getQueryData([QUERY_KEYS.PRODUCTS]);

      queryClient.setQueryData([QUERY_KEYS.PRODUCTS], (old) =>
        old.filter((product) => product.id !== productId)
      );

      return { previousProducts };
    },
    onError: (error, productId, context) => {
      queryClient.setQueryData([QUERY_KEYS.PRODUCTS], context.previousProducts);
      console.error("Error deleting product:", error);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};
