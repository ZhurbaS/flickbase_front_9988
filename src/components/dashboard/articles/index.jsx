import { useEffect, useState } from 'react';
import { useNavigate, Link as NavLink } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { AdminTitle } from '../../../utils/tools';

import PaginateComponent from './paginate';
import {
  getPaginatedArticles,
  changeStatusArticle,
  removeArticle,
} from '../../../store/actions/articles';

import {
  Modal,
  Button,
  ButtonToolbar,
  ButtonGroup,
  InputGroup,
  FormControl,
} from 'react-bootstrap';

const AdminArticles = () => {
  const articles = useSelector((state) => state.articles);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [removeAlert, setRemoveAlert] = useState(false); /// MODAL STATE
  const [toRemove, setToRemove] = useState(null); // ID TO REMOVE

  const handleClose = () => setRemoveAlert(false);
  const handleShow = (id = null) => {
    setToRemove(id);
    setRemoveAlert(true);
  };

  /// PAGINATE FUNC
  const goToPrevPage = (page) => {
    dispatch(getPaginatedArticles({ page }));
  };

  const goToNextPage = (page) => {
    dispatch(getPaginatedArticles({ page }));
  };

  const goToEdit = (id) => {
    navigate(`/dashboard/articles/edit/${id}`);
  };

  const handleStatusChange = (status, _id) => {
    let newStatus = status === 'draft' ? 'public' : 'draft';
    dispatch(changeStatusArticle({ newStatus, _id }));
  };

  const handleDelete = () => {
    dispatch(removeArticle(toRemove))
      .unwrap()
      .finally(() => {
        setRemoveAlert(false);
        setToRemove(null);
      });
  };

  /// PAGINATE FUNC

  useEffect(() => {
    dispatch(getPaginatedArticles({}));
  }, []);

  return (
    <>
      <AdminTitle title="Статті" />
      <div className="articles_table">
        <ButtonToolbar className="mb-3">
          <ButtonGroup className="me-2">
            <Button
              as={NavLink}
              to="/dashboard/articles/add"
              variant="secondary"
            >
              Додати статтю
            </Button>
          </ButtonGroup>
          <form>
            <InputGroup>
              <InputGroup.Text id="btngr1">@</InputGroup.Text>
              <FormControl type="text" placeholder="Пошук" />
            </InputGroup>
          </form>
        </ButtonToolbar>

        <>
          <PaginateComponent
            articles={articles.adminArticles}
            goToEdit={(id) => goToEdit(id)}
            goToPrevPage={(page) => goToPrevPage(page)}
            goToNextPage={(page) => goToNextPage(page)}
            handleStatusChange={(status, id) => handleStatusChange(status, id)}
            handleShow={(id) => handleShow(id)}
          />
        </>

        <Modal show={removeAlert} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Ви впевнені?</Modal.Title>
          </Modal.Header>
          <Modal.Body>Цю дію буде неможливо відмінити</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Упс, закрийте це
            </Button>
            <Button variant="danger" onClick={() => handleDelete()}>
              Видалити
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

export default AdminArticles;
