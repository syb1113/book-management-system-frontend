import { Form, Input, message, Modal, Image } from "antd";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import { bookDetail } from "../../../interfaces/idnex";
import { useCallback, useEffect } from "react";

interface DetailBookModalProps {
  id: number;
  isOpen: boolean;
  handleClose: () => void;
}
const layout = {
  labelCol: { span: 6 },
  wrapperCol: { span: 18 },
};

export interface DetailBook {
  id: number;
  name: string;
  author: string;
  description: string;
  cover: string;
}

export function DetailBookModal(props: DetailBookModalProps) {
  const [form] = useForm<DetailBook>();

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
      onCancel={() => props.handleClose()}
      okText={"更新"}
    >
      <Form form={form} colon={false} {...layout}>
        <Form.Item label="图书名称" name="name">
          <Input disabled />
        </Form.Item>
        <Form.Item label="作者" name="author">
          <Input disabled />
        </Form.Item>
        <Form.Item label="描述" name="description">
          <TextArea disabled />
        </Form.Item>
        <Form.Item
          label="封面"
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.cover !== currentValues.cover
          }
        >
          {() => (
            <Image
              width={200}
              height={200}
              src={`http://localhost:3000/${form.getFieldValue("cover") || ""}`}
              fallback=""
            />
          )}
        </Form.Item>
      </Form>
    </Modal>
  );
}
