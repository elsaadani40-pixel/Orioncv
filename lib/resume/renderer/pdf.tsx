import { Document, Page, Text, View, StyleSheet, Font, Image as PDFImage } from '@react-pdf/renderer';
import { LayoutEngine } from '../engine/layout.engine';
import { RenderNode } from '../engine/types';
import { defaultTheme } from '../engine/style.engine';

Font.register({
  family: 'Noto Sans Arabic',
  src: 'https://fonts.gstatic.com/ea/notosansarabic/v1/NotoSansArabic-Regular.ttf',
});

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Noto Sans Arabic' },
});

export class PDFRenderer {
  static async render(renderTree: RenderNode, pageWidth = 595, pageHeight = 842) {
    const layout = LayoutEngine.compute(renderTree, { width: pageWidth - 80, height: pageHeight - 80 });
    const pages = this.splitPages(layout, pageHeight);
    return (
      <Document>
        {pages.map((pageLayout, idx) => (
          <Page key={idx} size="A4" style={styles.page}>
            {this.renderLayout(pageLayout)}
          </Page>
        ))}
      </Document>
    );
  }

  private static splitPages(layout: any, pageHeight: number): any[] {
    const pages: any[] = [];
    let currentPage: any = { node: layout.node, children: [], y: 0 };
    for (const child of layout.children) {
      if (child.y + child.height > pageHeight - 80) {
        pages.push(currentPage);
        currentPage = { node: layout.node, children: [], y: 0 };
        child.y = 0;
      }
      currentPage.children.push(child);
    }
    if (currentPage.children.length) pages.push(currentPage);
    return pages;
  }

  private static renderLayout(box: any): React.ReactNode {
    const node = box.node;
    if (node.type === 'Text') {
      const style = { fontSize: node.props.fontSize || 10, color: node.props.color || defaultTheme.colors.text };
      return <Text style={style}>{node.props.content || node.children}</Text>;
    }
    if (node.type === 'Image') {
      return <PDFImage src={node.props.src} style={{ width: node.props.width || 100, height: node.props.height || 'auto' }} />;
    }
    if (node.type === 'Stack') {
      const direction = node.props.direction === 'horizontal' ? 'row' : 'column';
      return (
        <View style={{ flexDirection: direction, gap: node.props.spacing || 8 }}>
          {box.children.map((child: any, idx: number) => (
            <View key={idx}>{this.renderLayout(child)}</View>
          ))}
        </View>
      );
    }
    if (node.type === 'Grid') {
      const columns = node.props.columns || 2;
      const gap = node.props.gap || 8;
      return (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -gap / 2 }}>
          {box.children.map((child: any, idx: number) => (
            <View key={idx} style={{ width: `${100 / columns}%`, paddingHorizontal: gap / 2 }}>
              {this.renderLayout(child)}
            </View>
          ))}
        </View>
      );
    }
    if (node.type === 'Section') {
      return (
        <View style={{ marginBottom: 16 }}>
          {node.props.title && <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 8 }}>{node.props.title}</Text>}
          <View>{box.children.map((child: any, idx: number) => this.renderLayout(child))}</View>
        </View>
      );
    }
    return null;
  }
}
