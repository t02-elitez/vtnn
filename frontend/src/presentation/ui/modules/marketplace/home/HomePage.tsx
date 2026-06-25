'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MarketplaceLayout } from '@/presentation/ui/modules/marketplace/layout';

export function HomePage() {
  return (
    <MarketplaceLayout>
      {/* Banner Section */}
      <section className="bg-gradient-to-r from-leaf-600 to-leaf-700 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Vật Tư Nông Nghiệp Chất Lượng Cao
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Cung cấp hạt giống, phân bón, thuốc bảo vệ thực vật chính hãng
          </p>
          <Link href="/products">
            <Button
              variant="default"
              className="bg-harvest-500 hover:bg-harvest-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition-colors"
            >
              Khám phá ngay
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 px-4 bg-background">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-primary">
            Danh Mục Sản Phẩm
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Hạt Giống', 'Phân Bón', 'Thuốc BVTV', 'Công Cụ'].map((category) => (
              <Card key={category} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="flex flex-col items-center py-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-3xl">🌱</span>
                  </div>
                  <h3 className="font-semibold text-center">{category}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-4 bg-muted">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-primary">
            Sản Phẩm Nổi Bật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Phân bón sinh học</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Tăng năng suất cây trồng hữu cơ</p>
                <p className="text-2xl font-bold text-primary mt-2">250.000đ</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Hạt giống lúa chất lượng</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Giống lúa dai, năng suất cao</p>
                <p className="text-2xl font-bold text-primary mt-2">180.000đ</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Thuốc sinh học</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Bảo vệ cây trồng an toàn</p>
                <p className="text-2xl font-bold text-primary mt-2">120.000đ</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-12 px-4 bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="text-3xl mb-3">✅</div>
              <h3 className="font-semibold mb-2 text-primary">Chính hãng 100%</h3>
              <p className="text-sm text-muted-foreground">Sản phẩm có nguồn gốc rõ ràng, đầy đủ chứng nhận.</p>
            </div>
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="text-3xl mb-3">🚚</div>
              <h3 className="font-semibold mb-2 text-primary">Giao hàng toàn quốc</h3>
              <p className="text-sm text-muted-foreground">Hỗ trợ giao nhanh đến tận nơi cho bà con nông dân.</p>
            </div>
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="text-3xl mb-3">📞</div>
              <h3 className="font-semibold mb-2 text-primary">Tư vấn kỹ thuật</h3>
              <p className="text-sm text-muted-foreground">Đội ngũ hỗ trợ giúp chọn vật tư phù hợp từng loại cây trồng.</p>
            </div>
          </div>
        </div>
      </section>
    </MarketplaceLayout>
  );
}
