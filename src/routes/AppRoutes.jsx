import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import AdminLayout from '../layouts/AdminLayout'
import ProtectedRoute from './ProtectedRoute'
import { SkeletonRow } from '../components/ui/Skeleton'

const Home = lazy(() => import('../pages/Home'))
const Search = lazy(() => import('../pages/Search'))
const SongDetail = lazy(() => import('../pages/SongDetail'))
const AlbumPage = lazy(() => import('../pages/AlbumPage'))
const ArtistPage = lazy(() => import('../pages/ArtistPage'))
const PlaylistPage = lazy(() => import('../pages/PlaylistPage'))
const AdminLogin = lazy(() => import('../pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'))
const ManageSongs = lazy(() => import('../pages/admin/ManageSongs'))
const ManageArtists = lazy(() => import('../pages/admin/ManageArtists'))
const ManageAlbums = lazy(() => import('../pages/admin/ManageAlbums'))
const ManagePlaylists = lazy(() => import('../pages/admin/ManagePlaylists'))
const ManageSections = lazy(() => import('../pages/admin/ManageSections'))
const ManagePlatforms = lazy(() => import('../pages/admin/ManagePlatforms'))

const Fallback = () => <div className="p-8"><SkeletonRow /><SkeletonRow /></div>

export default function AppRoutes() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/songs/:id" element={<SongDetail />} />
          <Route path="/albums/:id" element={<AlbumPage />} />
          <Route path="/artists/:id" element={<ArtistPage />} />
          <Route path="/playlists/:id" element={<PlaylistPage />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={
          <ProtectedRoute><AdminLayout /></ProtectedRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="songs" element={<ManageSongs />} />
          <Route path="artists" element={<ManageArtists />} />
          <Route path="albums" element={<ManageAlbums />} />
          <Route path="playlists" element={<ManagePlaylists />} />
          <Route path="sections" element={<ManageSections />} />
          <Route path="platforms" element={<ManagePlatforms />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
