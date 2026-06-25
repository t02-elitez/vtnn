'use client'

import type { MenuProps } from 'antd'
import { HomeOutlined, ProductOutlined, FileTextOutlined, BarChartOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons'// MENU ITEMS

export const adminMenuItems: MenuProps['items'] = [
  {
    key: 'quan-ly',
    label: 'Quản lý',
    type: 'group',
    children: [
      { key: '/admin/dashboard', icon: <HomeOutlined />, label: 'Bảng điều khiển' },
      { key: '/admin/products', icon: <ProductOutlined />, label: 'Sản phẩm' },
      { key: '/admin/orders', icon: <FileTextOutlined />, label: 'Đơn hàng' },
      { key: '/admin/blog', icon: <FileTextOutlined />, label: 'Bài viết' },
      { key: '/admin/statistics', icon: <BarChartOutlined />, label: 'Thống kê' },
    ],
  },
  {
    key: 'he-thong',
    label: 'Hệ thống',
    type: 'group',
    children: [
      { key: '/admin/settings', icon: <SettingOutlined />, label: 'Cài đặt' },
      { key: '/admin/accounts', icon: <UserOutlined />, label: 'Tài khoản' },
    ],
  },
]

// Header user menu
export const userMenuItems: MenuProps['items'] = [
  { key: 'profile', label: 'Hồ sơ của tôi' },
  { key: 'settings', label: 'Cài đặt' },
  { type: 'divider' },
  { key: 'logout', label: 'Đăng xuất', danger: true },
]