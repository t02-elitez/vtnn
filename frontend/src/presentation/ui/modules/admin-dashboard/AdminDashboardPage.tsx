'use client'

import { Card, Row, Col, Statistic, Empty } from 'antd'
import { useTranslation } from '@core/i18n'
import styles from './AdminDashboard.module.css'

export function AdminDashboardPage() {
  const { t } = useTranslation()

  // TODO: Replace with real data from useDashboardStats hook when available
  const kpiData = [
    { title: t('dashboard.kpi.revenue'), value: '24,560,000', suffix: 'đ', trend: '+12%' },
    { title: t('dashboard.kpi.orders'), value: '142', trend: '+5%' },
    { title: t('dashboard.kpi.inventory'), value: '2,847', trend: '-2%' },
    { title: t('dashboard.kpi.customers'), value: '3,567', trend: '+8%' },
  ]

  return (
    <div className={styles.container}>
      <div className={styles.pageTitle}>
        <h1>{t('dashboard.title')}</h1>
        <p>{t('dashboard.welcome')}</p>
      </div>

      <Row gutter={[16, 16]}>
        {/* KPI Cards */}
        {kpiData.map((item, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card className={styles.kpiCard}>
              <Statistic
                title={item.title}
                value={item.value}
                suffix={item.suffix}
                style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px' }}
              />
              <div className={styles.trend}>{item.trend}</div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        {/* Chart Placeholder */}
        <Col xs={24} lg={16}>
          <Card>
            <h3>{t('dashboard.chart.placeholder')}</h3>
            <Empty description="Chưa có dữ liệu" />
          </Card>
        </Col>

        {/* Recent Orders */}
        <Col xs={24} lg={8}>
          <Card>
            <h3>{t('dashboard.recentOrders')}</h3>
            <div style={{ minHeight: '200px' }}>
              <Empty description="Không có đơn hàng mới" />
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        {/* Recent Activity */}
        <Col xs={24}>
          <Card>
            <h3>{t('dashboard.recentActivity')}</h3>
            <div style={{ minHeight: '200px' }}>
              <Empty description="Không có hoạt động gần đây" />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}