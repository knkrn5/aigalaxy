const location = useLocation();

const targetPath = `/ai-debate/${debateId}`;
if (location.pathname !== targetPath) {
  navigate(targetPath);
}
