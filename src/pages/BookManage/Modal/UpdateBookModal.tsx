import { Form, Input, message, Modal } from "antd";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import { CoverUpload } from "../Coverupload";
import { bookDetail, updateBook } from "../../../interfaces/idnex";
import { useCallback, useEffect } from "react";

interface UpdateBookModalProps {
  id: number;
  isOpen: boolean;
  handleClose: () => void;
  handleSubmit: () => void;
}
const layout = {
  labelCol: { span: 6 },
  wrapperCol: { span: 18 },
};

export interface UpdateBook {
  id: number;
  name: string;
  author: string;
  description: string;
  cover: string;
}

export function UpdateBookModal(props: UpdateBookModalProps) {
  const [form] = useForm<UpdateBook>();

  const handleOk = async function () {
    await form.validateFields();

    const values = await form.validateFields();
    const data = {
      ...values,
      id: props.id,
    };

    try {
      const res = await updateBook(data);
      if (res.status === 200 || res.status === 201) {
        message.success("修改成功");
        form.resetFields();
        props.handleClose();
        props.handleSubmit();
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      message.error(error.response?.data?.message || "修改失败");
    }
  };
  const getBook = useCallback(async () => {
    if (!props.id) {
      return;
    }
    try {
      const res = await bookDetail(props.id);
      if (res.status === 200 || res.status === 201) {
        form.setFieldsValue(res.data);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      message.error(error.response?.data?.message || "获取图书失败");
    }
  }, [form, props.id]);

  useEffect(() => {
    getBook();
  }, [getBook]);

  return (
    <Modal
      title="更新图书"
      open={props.isOpen}
      onOk={handleOk}
      onCancel={() => props.handleClose()}
      okText={"更新"}
    >
      <Form form={form} colon={false} {...layout}>
        <Form.Item
          label="图书名称"
          name="name"
          rules={[{ required: true, message: "请输入图书名称!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="作者"
          name="author"
          rules={[{ required: true, message: "请输入图书作者!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="描述"
          name="description"
          rules={[{ required: true, message: "请输入图书描述!" }]}
        >
          <TextArea />
        </Form.Item>
        <Form.Item
          label="封面"
          name="cover"
          rules={[{ required: true, message: "请上传图书封面!" }]}
        >
          <CoverUpload />
        </Form.Item>
      </Form>
    </Modal>
  );
}
