import { Link as RouterLink } from 'react-router';
import { List, ListItemButton, ListItemText } from '@mui/material';
import { useSelector } from 'react-redux';

const AdminLayout = (props) => {
  const users = useSelector((state) => state.users);

  return (
    <>
      <div className="row adminLayout">
        <nav className="col-md-2 d-none d-md-block sidebar">
          <div>
            <List>
              <ListItemButton component={RouterLink} to="/dashboard/profile">
                <ListItemText primary="Профіль" />
              </ListItemButton>
              {users.data.role === 'admin' ? (
                <>
                  <ListItemButton
                    component={RouterLink}
                    to="/dashboard/articles"
                  >
                    <ListItemText primary="Статті" />
                  </ListItemButton>
                  <ListItemButton
                    component={RouterLink}
                    to="/dashboard/categories"
                  >
                    <ListItemText primary="Категорії" />
                  </ListItemButton>
                </>
              ) : null}
            </List>
          </div>
        </nav>
        <main role="main" className="col-md-9 ml-sm-auto col-lg-10 pt-3 px-4">
          {props.children}
        </main>
      </div>
    </>
  );
};

export default AdminLayout;
