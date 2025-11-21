import React from "react";
import { Box, Button } from "@mui/material";
import { ArrowBack, CheckCircle, RestartAlt } from "@mui/icons-material";
import Swal from "sweetalert2";

interface SummaryActionsProps {
	onBackClick: () => void;
	onConfirmClick: () => void;
	onStartOverClick: () => void;
}

const SummaryActions = ({
	onBackClick,
	onConfirmClick,
	onStartOverClick,
}: SummaryActionsProps) => {
	const handleConfirm = async () => {
		const result = await Swal.fire({
			title: "Confirm Booking",
			text: "Are you sure you want to confirm this booking?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#10b981",
			cancelButtonColor: "#ef4444",
			confirmButtonText: "Yes, confirm!",
			cancelButtonText: "Cancel",
		});

		if (result.isConfirmed) {
			onConfirmClick();
			Swal.fire({
				title: "Booking Confirmed!",
				text: "Your booking has been successfully confirmed.",
				icon: "success",
				confirmButtonColor: "#10b981",
			});
		}
	};

	return (
		<Box className="flex gap-3 justify-center mt-10 pt-6 border-t border-gray-200">
			<Button 
				variant="outlined" 
				onClick={onBackClick}
				size="large"
				className="px-8 border-gray-300 text-gray-700 hover:bg-gray-50"
				startIcon={<ArrowBack />}
			>
				Back
			</Button>
			<Button
				variant="contained"
				color="success"
				size="large"
				className="px-16 shadow-lg"
				onClick={handleConfirm}
				startIcon={<CheckCircle />}
			>
				Confirm Booking
			</Button>
			<Button 
				variant="text" 
				onClick={onStartOverClick}
				size="large"
				className="text-gray-500 hover:text-gray-700"
				startIcon={<RestartAlt />}
			>
				Start Over
			</Button>
		</Box>
	);
};

export default SummaryActions;
