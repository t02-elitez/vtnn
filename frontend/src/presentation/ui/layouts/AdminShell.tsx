'use client'

import { Layout, Menu, Button, Badge, Dropdown, Avatar } from 'antd'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@presentation/hooks/useAuth'
import { adminMenuItems, userMenuItems } from './adminMenu'
import { MenuFoldOutlined, MenuUnfoldOutlined, BellOutlined } from '@ant-design/icons'
import styles from './AdminShell.module.css'

const { Header, Sider, Content, Footer } = Layout

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [selectedKey, setSelectedKey] = useState<string>(pathname)

  useEffect(() => {
    setSelectedKey(pathname)
  }, [pathname])

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key === 'logout') {
      // Logout logic would go here
      router.push('/admin/login')
    } else {
      router.push(key)
    }
  }

  const handleUserMenuClick = ({ key }: { key: string }) => {
    if (key === 'logout') {
      // Logout logic would go here
      router.push('/admin/login')
    } else {
      // Handle other user menu items
      router.push(`/admin/${key}`)
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
        width={240}
        breakpoint="md"
      >
        <div className={styles.logo}>Vật tư nông nghiệp</div>
        <Menu
          mode="inline"
          items={adminMenuItems}
          selectedKeys={[selectedKey]}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header className={styles.header}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', width: 42, height: 42 }}
          />
          <div style={{ flex: 1 }}></div>
          <Badge>
            <BellOutlined style={{ fontSize: '18px', color: '#fff' }} />
          </Badge>
          <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenuClick }}>
            <Avatar
              style={{
                backgroundColor: '#1890ff',
                marginLeft: 16,
                cursor: 'pointer',
              }}
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </Avatar>
          </Dropdown>
        </Header>
        <Content className={styles.content}>
          {children}
        </Content>
        <Footer className={styles.footer}>
          © 2026 Vật tư nông nghiệp
        </Footer>
      </Layout>
    </Layout>
  )
}