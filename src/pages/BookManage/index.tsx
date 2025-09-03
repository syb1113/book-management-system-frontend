import { Button, Card, Form, Input, message, Popconfirm } from "antd";
import "./index.css";
import { deleteBook, getBookList } from "../../interfaces/idnex";
import { useCallback, useEffect, useState } from "react";
import { CreateBookModal } from "./CreatBookModal";
import { UpdateBookModal } from "./Modal/UpdateBookModal";
import { DetailBookModal } from "./Modal/DetailBookModal";

interface Book {
  id: number;
  name: string;
  author: string;
  description: string;
  cover: string;
}
export function BookManage() {
  const [bookList, setBookList] = useState<Book[]>([]);
  const [name, setName] = useState<string>("");
  const [isCreateBookModalOpen, setCraeteBookModalOpen] = useState(false);
  const [isUpdateBookModalOpen, setUpdateBookModalOpen] = useState(false);
  const [isDetailBookModalOpen, setDetailBookModalOpen] = useState(false);
  const [uploadId, setuploadId] = useState(0);
  const [detailId, setdetailId] = useState(0);

  const fetchBookList = useCallback(async () => {
    try {
      const res = await getBookList(name);
      if (res.status === 200 || res.status === 201) {
        setBookList(res.data);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      message.error(error.response?.data?.message || "获取图书列表失败");
    }
  }, [name]);

  const handleDelete = async (id: number) => {
    try {
      await deleteBook(id);
      message.success("删除成功");
      fetchBookList();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      message.error(error.response?.data?.message || "删除失败");
    }
  };

  useEffect(() => {
    fetchBookList();
  }, [fetchBookList]);

  async function searchBook(value: { name: string }) {
    setName(value.name);
  }
  return (
    <div id="bookManage">
      <CreateBookModal
        isOpen={isCreateBookModalOpen}
        handleClose={() => {
          setCraeteBookModalOpen(false);
          setName("");
        }}
        handleSubmit={fetchBookList}
      ></CreateBookModal>
      <UpdateBookModal
        id={uploadId}
        isOpen={isUpdateBookModalOpen}
        handleClose={() => {
          setUpdateBookModalOpen(false);
          setName("");
        }}
        handleSubmit={fetchBookList}
      ></UpdateBookModal>
      <DetailBookModal
        id={detailId}
        isOpen={isDetailBookModalOpen}
        handleClose={() => {
          setDetailBookModalOpen(false);
          setName("");
        }}
      ></DetailBookModal>
      <h1>图书管理系统</h1>
      <div className="content">
        <div className="book-search">
          <Form
            name="search"
            layout="inline"
            colon={false}
            onFinish={searchBook}
          >
            <Form.Item label="图书名称" name="name">
              <Input />
            </Form.Item>
            <Form.Item label=" ">
              <Button type="primary" htmlType="submit">
                搜索图书
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                style={{ background: "green" }}
                onClick={() => {
                  setCraeteBookModalOpen(true);
                }}
              >
                添加图书
              </Button>
            </Form.Item>
          </Form>
        </div>
        <div className="book-list">
          {bookList.map((book) => {
            return (
              <Card
                className="card"
                hoverable
                style={{ width: 300 }}
                cover={
                  <img
                    alt="example"
                    src={`http://127.0.0.1:3000/${book.cover}`}
                  />
                }
              >
                <h2>{book.name}</h2>
                <div>{book.author}</div>
                <div className="links">
                  <a
                    href="#"
                    onClick={() => {
                      setdetailId(book.id);
                      setDetailBookModalOpen(true);
                    }}
                  >
                    详情
                  </a>
                  <a
                    href="#"
                    onClick={() => {
                      setuploadId(book.id);
                      setUpdateBookModalOpen(true);
                    }}
                  >
                    编辑
                  </a>

                  <Popconfirm
                    title="删除图书"
                    description="确定删除吗？"
                    onConfirm={() => {
                      handleDelete(book.id);
                    }}
                    okText="确定"
                    cancelText="取消"
                  >
                    <a href="#">删除</a>
                  </Popconfirm>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
