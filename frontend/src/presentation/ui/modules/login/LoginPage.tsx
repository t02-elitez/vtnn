'use client';

import { Card, Col, Row } from 'antd';
import './LoginPage.css';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <div className="login-page">
      <Row justify="center" align="middle" className="login-page-row">
        <Col xs={22} sm={18} md={14} lg={10} xl={8} xxl={6}>
          <Card className="login-card">
            <LoginForm />
          </Card>
        </Col>
      </Row>
    </div>
  );
}