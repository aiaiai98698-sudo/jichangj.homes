import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './styles/editorial.css'

import CouponCopyChip from './components/CouponCopyChip.vue'
import ObservatoryChart from './components/ObservatoryChart.vue'
import TechDiagram from './components/TechDiagram.vue'
import HomeEditorial from './components/HomeEditorial.vue'
import BrandIndex from './components/BrandIndex.vue'
import BrandProfile from './components/BrandProfile.vue'
import DealsCenter from './components/DealsCenter.vue'
import PricingDatabase from './components/PricingDatabase.vue'
import SubscriptionLedger from './components/SubscriptionLedger.vue'
import BrandCompare from './components/BrandCompare.vue'
import EvidenceGallery from './components/EvidenceGallery.vue'
import DirectoryExplorer from './components/DirectoryExplorer.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import SiteMapView from './components/SiteMapView.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('CouponCopyChip', CouponCopyChip)
    app.component('ObservatoryChart', ObservatoryChart)
    app.component('TechDiagram', TechDiagram)
    app.component('HomeEditorial', HomeEditorial)
    app.component('BrandIndex', BrandIndex)
    app.component('BrandProfile', BrandProfile)
    app.component('DealsCenter', DealsCenter)
    app.component('PricingDatabase', PricingDatabase)
    app.component('SubscriptionLedger', SubscriptionLedger)
    app.component('BrandCompare', BrandCompare)
    app.component('EvidenceGallery', EvidenceGallery)
    app.component('DirectoryExplorer', DirectoryExplorer)
    app.component('PagefindSearch', PagefindSearch)
    app.component('SiteMapView', SiteMapView)
  },
} satisfies Theme
