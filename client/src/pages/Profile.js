import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Box, Typography, Card, CardContent, Avatar } from '@mui/material';

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/profile/${id}`);
        setProfile(response.data.user);
        setPosts(response.data.posts);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [id]);

  if (!profile) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', mr: 2 }}>
          {profile.name.charAt(0)}
        </Avatar>
        <Box>
          <Typography variant="h4">{profile.name}</Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {profile.email}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            {profile.bio}
          </Typography>
        </Box>
      </Box>

      <Typography variant="h5" sx={{ mb: 2 }}>
        Posts
      </Typography>
      {posts.length === 0 ? (
        <Typography>No posts yet</Typography>
      ) : (
        posts.map((post) => (
          <Card key={post.id} sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                {new Date(post.created_at).toLocaleString()}
              </Typography>
              <Typography variant="body1">{post.content}</Typography>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
};

export default Profile;