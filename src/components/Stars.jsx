import { stars } from '../utils/format';

export default function Stars({ rating }) {
  return <div className="stars">{stars(rating)}</div>;
}
