import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { AdminTitle } from '../../../utils/tools';
import { Table, Row, Col } from 'react-bootstrap';

import { getCategories } from '../../../store/actions/articles';
import AddCategory from './addCategory';

const AdminCategories = () => {
  const articles = useSelector((state) => state.articles);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCategories({}));
  }, [dispatch]);

  return (
    <>
      <AdminTitle title="Категорії" />
      <Row>
        <Col>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Назва</th>
              </tr>
            </thead>
            <tbody>
              {articles.categories
                ? articles.categories.map((item) => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                    </tr>
                  ))
                : null}
            </tbody>
          </Table>
        </Col>
        <Col>
          <AddCategory />
        </Col>
      </Row>
    </>
  );
};

export default AdminCategories;
