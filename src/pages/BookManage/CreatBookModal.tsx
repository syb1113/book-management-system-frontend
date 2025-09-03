import { Form, Input, message, Modal } from "antd";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import { createBook } from "../../interfaces/idnex";
import { CoverUpload } from "./Coverupload";

interface CreateBookModalProps {
  isOpen: boolean;
  handleClose: () => void;
  handleSubmit: () => void;
}
const layout = {
  labelCol: { span: 6 },
  wrapperCol: { span: 18 },
};

export interface CreateBook {
  name: string;
  author: string;
  description: string;
  cover: string;
}

export function CreateBookModal(props: CreateBookModalProps) {
  const [form] = useForm<CreateBook>();

  const handleOk = async function () {
    await form.validateFields();

    const values = await form.validateFields();

    try {
      const res = await createBook(values);
      if (res.status === 200 || res.status === 201) {
        message.success("新增成功");
        form.resetFields();
        props.handleClose();
        props.handleSubmit();
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      message.error(error.response?.data?.message || "新增失败");
    }
  };

  return (
    <Modal
      title="新增图书"
      open={props.isOpen}
      onOk={handleOk}
      onCancel={() => props.handleClose()}
      okText={"创建"}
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
