const Footer = require('../models/footerModel');
const FooterImage = require('../models/footerImagesModel');
const { link } = require('../routes');

// Get footer data with nested images
const getFooterData = async (req, res) => {
  try {
    const footers = await Footer.getAllFooters();
    const result = await Promise.all(
      footers.map(async (footer) => {
        const images = await FooterImage.getImagesByFooterId(footer.id);
        return {
          id: footer.id,
          title: footer.title,
          content: footer.content,
          link: footer.link,
          img: images.map(image => ({ id: image.id, img: image.image_url }))
        };
      })
    );
    res.json(result);
  } catch (error) {
    console.error('Error fetching footer data:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update footer data
const updateFooter = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, link, img } = req.body;

    // Validate ID
    if (!id || ![1, 2].includes(Number(id))) {
      return res.status(400).json({ message: 'Invalid footer ID. Only 1 and 2 are allowed' });
    }

    // Update footer data
    const footerResult = await Footer.updateFooter(id, { title, content, link });
    if (footerResult === 0) {
      return res.status(404).json({ message: 'Footer not found' });
    }

    // Update images
    await FooterImage.updateImages(id, img || []);

    res.json({ message: 'Footer updated successfully' });
  } catch (error) {
    console.error('Error updating footer:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getFooterData, updateFooter };
