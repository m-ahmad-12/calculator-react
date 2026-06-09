import Item from './item';

function Para({item}) {
 return (
    <ul>
      {item.map((food) => (
        <Item key={food} food={food} />
      ))}
    </ul>
  );
}

export default Para;