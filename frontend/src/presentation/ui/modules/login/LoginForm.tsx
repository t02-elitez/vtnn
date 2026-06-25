'use client';

import { Form, Input, Button, Alert, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@presentation/hooks/useAuth';
import { useState } from 'react';

const { Title } = Typography;

type LoginFormValues = {
  username: string;
  password: string;
};

export default function LoginForm() {
  const { t } = useTranslation();
  const { login, loading, error } = useAuth();
  const [form] = Form.useForm<LoginFormValues>();

  const handleSubmit = async (values: LoginFormValues) => {
    await login(values);
  };

  return (
    <div className="login-form-container">
      <div className="login-header">
        <Title level={2} className="login-title">
          {t('login.title')}
        </Title>
        <Title level={5} type="secondary" className="login-subtitle">
          {t('login.subtitle')}
        </Title>
      </div>

      {error && (
        <Alert
          message={error}
          type="error"
          showIcon
          closable
          onClose={() => form.resetFields(['password'])}
          className="login-error-alert"
        />
      )}

      <Form
        form={form}
        name="login"
        initialValues={{ remember: true }}
        onFinish={handleSubmit}
        size="large"
        autoComplete="off"
        className="login-form"
      >
        <Form.Item<LoginFormValues>
          name="username"
          rules={[{ required: true, message: t('login.usernameRequired') }]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder={t('login.username')}
            disabled={loading}
          />
        </Form.Item>

        <Form.Item<LoginFormValues>
          name="password"
          rules={[{ required: true, message: t('login.passwordRequired') }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder={t('login.password')}
            disabled={loading}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            size="large"
            className="login-button"
          >
            {t('login.loginButton')}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}