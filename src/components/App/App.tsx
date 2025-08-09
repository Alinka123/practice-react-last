import Modal from "../Modal/Modal";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";

import css from "./App.module.css";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import { fetchPosts } from "../../services/postService";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import CreatePostForm from "../CreatePostForm/CreatePostForm";

export default function App() {
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isCreate, setIsCreate] = useState<boolean>(false);

  const [debauncedQuery] = useDebounce(query, 300);

  const { data } = useQuery({
    queryKey: ["posts", debauncedQuery, page],
    queryFn: () => fetchPosts(debauncedQuery, page),
    placeholderData: keepPreviousData,
  });

  const hanldeSearch = (newQuery: string) => {
    setPage(1);
    setQuery(newQuery);
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const toggleCreate = () => {
    setIsCreate(!isCreate);
  };
  const posts = data?.posts ?? [];

  const totalPages = data?.totalCount ? Math.ceil(data.totalCount / 8) : 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={query} onSearch={hanldeSearch} />
        {totalPages > 1 && (
          <Pagination totalPages={totalPages} currentPage={page} onPageChange={setPage} />
        )}
        <button
          className={css.button}
          onClick={() => {
            toggleModal();
            toggleCreate();
          }}
        >
          Create post
        </button>
      </header>
      {isModalOpen && (
        <Modal
          onClose={() => {
            toggleCreate();
            toggleModal();
          }}
        >
          {isCreate && (
            <CreatePostForm
              onClose={() => {
                toggleCreate();
                toggleModal();
              }}
            />
          )}
        </Modal>
      )}
      {posts.length > 0 && <PostList posts={posts} />}
    </div>
  );
}
